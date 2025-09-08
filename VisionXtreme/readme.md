# VisionXtreme client

## Authors

Marcin Wawrzyniak, Faculty of Electronics and Information Technology WUT

## About the project

### Overview

VisionXtreme is a system that aims to help in annotating image sets for object detection.
The project was implemented as a main part of bachelor thesis titled
_The application of vision-language models to support the image
annotation process_.

The project uses 2 machine learning models designed by [Ultralytics](https://www.ultralytics.com/):

- [YOLOv8Worldv2](https://docs.ultralytics.com/models/yolo-world/): a vision language model designed for open
  vocabulary object detection. In the project it is used for preannotation.
- [YOLOv8](https://docs.ultralytics.com/models/yolov8/): an object detection model. In the project it is used as a
  target detection model that users can train on annotated image set.

This project contains the code of VisionXtreme client application. The server can be accessed [here](https://github.com/XarakBendardo/VisionXtreme-server).

### Features

In current version the system provides the following features:

- Registration and login using Google account.
- Creating projects and uploading image sets. Image set should be uploaded as a single directory
  (which can have subdirectories). Supported image types are JPEG and PNG.
- Running preannotation.
- Modification of automatically generated annaotations.
- Fully manual annotation.
- Downloading the annotations in YOLO format.
- Training the detection model and getting overview of the results.
- Downloading the results along with the trained model.

## Project structure

The client application is a SPA that uses React and Redux frameworks.

### Modules

- `components` module contains React components.
- `containers` module contains contains React component definitions of the pages of the application.
- `hooks` module contains custom hooks that handle JWT storage, callig API etc.
- `images` module contains static image assets of the application.
- `network` module contains two main compontnts:
    - `api.tsx` file containing generic definition of an API call.
    - `service` module containing specific API calls used to perform actions.
- `store` module contains following components:
    - `store.ts` file with the definition of the global Redux store.
    - `reducerWrappers.ts` file with helper methods that wrap some of the Redux store reducers.
    - `slices` module that contains Redux store slices.
- `styles` module contains definition of the application color theme.
- `utils` module contains utility objects and functions that help manage application logic and state.

### Testing

There are unit tests implemented in the project. The tests are placed in `test` module. Tests regarding particular modules and files are placed in file hierarchy analogical to the `src` modules, e.g. tests for `src/hooks/useNonNullParams.tsx` are placed in `test/hooks/useNonNullParams.test.ts` file. Unit tests were implemented for following modules:

- `hooks`.
- `network`.
- `store`.
- `utils`.

Tests should be run using `npx jest` command.

## Launching the client applictaion

### Prerequisites

1. Docker installed.
2. Node.js v20.19.4 or newer.
3. VisionXtreme server set up (see [server repository readme](https://github.com/XarakBendardo/VisionXtreme-server)).

### Building and running the applictaion

To build and run the application use commands from **Usefull commands** section.

## Useful commands

1. The commands shown below should be run **in project root directory** (VisionXtreme).
2. The names inside `<>` can be chosen freely.``

### Building the container

```shell
docker build -t <image-name> .
```

### Running the container

```shell
docker run --name <container-name> -p 5173:5173 <image-name>
```

### Stopping the container

```shell
docker stop <container-name>
```

### Starting stopped container

```shell
docker start <container-name>
```
