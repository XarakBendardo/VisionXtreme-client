import { Button, CircularProgress, Grid, List, ListItem, Typography, useTheme } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import ImageIcon from "@mui/icons-material/Image";
import DownloadIcon from "@mui/icons-material/Download";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import { useApiCall } from "../../hooks/useApiCall";
import { getDetectionModelTrainingResultsZip } from "../../network/service/projectService";
import { useAuth } from "../../hooks/useAuth";
import useNonNullParams from "../../hooks/useNonNullParams";
import { downloadBlob } from "../../utils/projectUtils";
import { PopupProps } from "../../types";

interface DetectionModelTrainingPopupProps extends PopupProps {}

export default function DetectionModelTrainingPopup({ open, setOpen }: DetectionModelTrainingPopupProps) {
    const theme = useTheme();
    const callApi = useApiCall();
    const { token } = useAuth();
    const { projectName } = useNonNullParams();

    const trainingResults = useSelector((state: RootState) => state.projectStorage.trainingResults);

    const [selectedImageSrc, setSelectedImgSrc] = useState("");
    const [isZipFetching, setIsZipFetching] = useState(false);

    function handleClose() {
        setOpen(false);
    }

    function handleDownloadResults() {
        setIsZipFetching(true);
        callApi(
            getDetectionModelTrainingResultsZip,
            [projectName, token],
            (blob) => {
                downloadBlob(blob, `${projectName}_train_results.zip`);
                setIsZipFetching(false);
            },
            () => {
                setIsZipFetching(false);
            },
        );
    }

    return (
        <Dialog
            open={open}
            sx={{
                "& .MuiDialog-paper": {
                    maxWidth: "1000px",
                    width: "1000px",
                    height: "600px",
                },
            }}
            closeAfterTransition={false} // to surpress aria-hidden warning
        >
            <DialogTitle
                variant="h4"
                style={{ backgroundColor: theme.palette.background.default, textAlign: "center" }}
            >
                Training results overview
            </DialogTitle>
            <DialogContent
                style={{ backgroundColor: theme.palette.background.default, paddingTop: 0, paddingBottom: 0 }}
            >
                <Grid container height={"100%"} spacing={"10px"}>
                    <Grid
                        size={3}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                        }}
                    >
                        <div>
                            <Typography variant="h6" style={{ textAlign: "center" }}>
                                General information
                            </Typography>
                            {trainingResults && (
                                <List>
                                    <ResultMenuItem
                                        key={"results"}
                                        text="Results"
                                        onClick={() =>
                                            setSelectedImgSrc(`data:image/png;base64,${trainingResults.results}`)
                                        }
                                    />
                                    <ResultMenuItem
                                        key={"labels"}
                                        text="Labels"
                                        onClick={() =>
                                            setSelectedImgSrc(`data:image/jpg;base64,${trainingResults.labels}`)
                                        }
                                    />
                                    <ResultMenuItem
                                        key={"confision-matrix"}
                                        text="Confuxion matrix"
                                        onClick={() =>
                                            setSelectedImgSrc(
                                                `data:image/png;base64,${trainingResults.confusionMatrix}`,
                                            )
                                        }
                                    />
                                </List>
                            )}
                            <Typography variant="h6" style={{ textAlign: "center" }}>
                                Batches
                            </Typography>
                            {trainingResults && (
                                <List>
                                    {trainingResults.trainBatches.map((batchImg, index) => (
                                        <ResultMenuItem
                                            key={`train-batch-${index}`}
                                            text={`train batch ${index}`}
                                            onClick={() => setSelectedImgSrc(`data:image/png;base64,${batchImg}`)}
                                        />
                                    ))}
                                </List>
                            )}
                        </div>
                        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "5px" }}>
                            {trainingResults && (
                                <Button
                                    variant="contained"
                                    style={{ width: "100%" }}
                                    onClick={handleDownloadResults}
                                    disabled={isZipFetching}
                                >
                                    {isZipFetching ? <CircularProgress color="inherit" size={24} /> : <DownloadIcon />}
                                    Download all results
                                </Button>
                            )}
                            <Button variant="outlined" style={{ width: "100%" }} onClick={handleClose}>
                                <CloseIcon />
                                Close
                            </Button>
                        </div>
                    </Grid>
                    <Grid size={9} height={"100%"} display={"flex"} justifyContent={"center"}>
                        {selectedImageSrc !== "" && (
                            <img src={selectedImageSrc} style={{ maxWidth: "100%", maxHeight: "100%" }} />
                        )}
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions
                style={{
                    justifyContent: "end",
                    backgroundColor: theme.palette.background.default,
                }}
            ></DialogActions>
        </Dialog>
    );
}

interface ResultMenuItemProps {
    text: string;
    onClick?: React.MouseEventHandler<HTMLDivElement>;
}

function ResultMenuItem({ text, onClick }: ResultMenuItemProps) {
    return (
        <div onClick={onClick} style={{ cursor: "pointer" }}>
            <ListItem>
                <ImageIcon />
                <Typography>{text}</Typography>
            </ListItem>
        </div>
    );
}
