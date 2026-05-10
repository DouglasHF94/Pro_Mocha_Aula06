const assert = require('assert');

const {
    fazerLogin
} = require('../login');


describe('Testes de Login', () => {

    //Coloquei os dados e me retornou login com sucesso pois possue cadastro no banco
    it('Deve realizar login com sucesso', () => {

        const resultado = fazerLogin(
            'douglas@email.com',
            '123456'
        );

        assert.strictEqual(
            resultado,
            'Login realizado com sucesso'
        );
    });


    //usuario expirado
    it('Deve informar credencial expirada', () => {

        const resultado = fazerLogin(
            'maria@email.com',
            'senha123'
        );

        assert.strictEqual(
            resultado,
            'Renove suas credenciais'
        );
    });


    //usuario não encontado
    it('Deve informar usuário não encontrado', () => {

        const resultado = fazerLogin(
            'naoexiste@email.com',
            '123456'
        );

        assert.strictEqual(
            resultado,
            'Usuário não encontrado'
        );
    });


    //senha incorreta
    it('Deve informar senha incorreta', () => {

        const resultado = fazerLogin(
            'douglas@email.com',
            'senhaErrada'
        );

        assert.strictEqual(
            resultado,
            'Senha incorreta'
        );
    });

});
