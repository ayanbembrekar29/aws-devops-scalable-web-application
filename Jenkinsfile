pipeline 
{
    agent any

    stages {

        stage('Checkout')  // github se project ka code download krega
        {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies')  // Required packages install karega.
        {
            steps {
                sh 'npm ci'
            }
        }

        stage('Code Quality')  //code ko scan krega errors find krne without execution 
        {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Test') // Automated tests run karega.
        {
            steps {
                sh 'npm test'
            }
        }
    }
}