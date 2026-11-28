import jenkins.model.Jenkins
import com.cloudbees.plugins.credentials.*
import com.cloudbees.plugins.credentials.domains.Domain
import org.jenkinsci.plugins.plaincredentials.impl.FileCredentialsImpl
import org.jenkinsci.plugins.workflow.job.WorkflowJob
import org.jenkinsci.plugins.workflow.cps.CpsFlowDefinition

def jenkins = Jenkins.get()

// Secret file credential built from the project's .env
def envFile = new File('/project/.env')
def store = SystemCredentialsProvider.getInstance().getStore()
if (envFile.exists() && !store.getCredentials(Domain.global()).any { it.id == 'playwright-env' }) {
    store.addCredentials(Domain.global(), new FileCredentialsImpl(
        CredentialsScope.GLOBAL, 'playwright-env', 'Adactin .env', 'env',
        SecretBytes.fromBytes(envFile.bytes)))
} else if (!envFile.exists()) {
    println 'WARNING: /project/.env not found; create it and restart Jenkins to add the playwright-env credential'
}

// Pipeline job that runs jenkins/Jenkinsfile.docker
def script = new File('/project/jenkins/Jenkinsfile.docker').text
def job = jenkins.getItem('playwright-tests') ?: jenkins.createProject(WorkflowJob, 'playwright-tests')
job.setDefinition(new CpsFlowDefinition(script, true))
job.save()
jenkins.save()
