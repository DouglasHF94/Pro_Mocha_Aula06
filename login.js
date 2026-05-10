const usuarios = [

    {
        id: 1,
        nome: 'Douglas',
        email: 'douglas@email.com',
        senha: '123456',
        expirado: false
    },

    {
        id: 2,
        nome: 'Maria',
        email: 'maria@email.com',
        senha: 'senha123',
        expirado: true
    },

    {
        id: 3,
        nome: 'João',
        email: 'joao@email.com',
        senha: 'abc123',
        expirado: false
    }
];


function fazerLogin(email, senha) {

    //usei o find para procurar dentro da array o primeiro que ele achar ele vai retornar
    //e depois coloquei os if para comparar os dados. 
    const usuario = usuarios.find(
        usuario => usuario.email === email
    );


    if (!usuario) {
        return 'Usuário não encontrado';
    }


    if (usuario.expirado === true) {
        return 'Renove suas credenciais';
    }


    if (usuario.senha !== senha) {
        return 'Senha incorreta';
    }


    return 'Login realizado com sucesso';
}


module.exports = {
    fazerLogin
};
