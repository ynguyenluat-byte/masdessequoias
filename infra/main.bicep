param location string = resourceGroup().location
param appName string = 'masdessequoias'
param sku string = 'S1'
param sqlServerName string = '${appName}sql'
param sqlDatabaseName string = '${appName}db'
param storageAccountName string = '${appName}storage'

resource webApp 'Microsoft.Web/sites@2021-02-01' = {
  name: appName
  location: location
  kind: 'app'
  properties: {
    serverFarmId: appServicePlan.id
  }
}

resource appServicePlan 'Microsoft.Web/serverfarms@2021-02-01' = {
  name: '${appName}Plan'
  location: location
  sku: {
    Tier: 'Standard'
    Size: sku
  }
}

resource sqlServer 'Microsoft.Sql/servers@2021-02-01' = {
  name: sqlServerName
  location: location
  properties: {
    administratorLogin: 'sqladmin'
    administratorLoginPassword: 'YourStrong!Passw0rd'
  }
}

resource sqlDatabase 'Microsoft.Sql/servers/databases@2021-02-01' = {
  name: sqlDatabaseName
  parent: sqlServer
  properties: {
    edition: 'Standard'
    requestedServiceObjective: 'S0'
  }
}

resource storageAccount 'Microsoft.Storage/storageAccounts@2021-02-01' = {
  name: storageAccountName
  location: location
  sku: {
    name: 'Standard_LRS'
  }
  kind: 'StorageV2'
}

output webAppUrl string = webApp.defaultHostName
output sqlConnectionString string = 'Server=tcp:${sqlServerName}.database.windows.net;Database=${sqlDatabaseName};User ID=sqladmin;Password=YourStrong!Passw0rd;Encrypt=true;Connection Timeout=30;'