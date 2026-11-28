# Local Jenkins with Docker CLI and the plugins the pipeline needs
FROM jenkins/jenkins:lts-jdk21

USER root

# Docker CLI only; builds run on the host's Docker engine through the mounted socket
COPY --from=docker:27-cli /usr/local/bin/docker /usr/local/bin/docker

RUN jenkins-plugin-cli --plugins workflow-aggregator htmlpublisher credentials-binding plain-credentials

# Skip the setup wizard and allow the Playwright HTML report to render
ENV JAVA_OPTS="-Djenkins.install.runSetupWizard=false -Dhudson.model.DirectoryBrowserSupport.CSP="

# Creates the playwright-env credential and the playwright-tests job on startup
COPY init/ /usr/share/jenkins/ref/init.groovy.d/
