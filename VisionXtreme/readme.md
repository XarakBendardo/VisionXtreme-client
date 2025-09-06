### Useful commands

## Useful commands

1. The commands shown below should be run **in project root directory**.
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
