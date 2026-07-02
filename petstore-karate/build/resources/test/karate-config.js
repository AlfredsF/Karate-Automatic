/**
*Configuracion global de Karate
    Se ejecuta una vez de todos los tests
*/
function fn(){
    var config = {
        //URL Base API
        baseUrl: 'https://petstore.swagger.io/v2'
    };
    return config;
}