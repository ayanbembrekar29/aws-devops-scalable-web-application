pipeline 
{
    agent any

    stages {
        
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