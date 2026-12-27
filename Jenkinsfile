pipeline {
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

        stage('Test') // Automated tests run karega.
        {
            steps {
                sh 'npm test'
            }
        }
    }
}