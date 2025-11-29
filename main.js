document.addEventListener('DOMContentLoaded', function() {
    const endpoint = `http://api.github.com/users/MarcusOW`;

    $.ajax(endpoint).done(function(resposta) {
        const name = resposta.name
        const login = resposta.login
        const repos = resposta.public_repos
        const followers = resposta.followers
        const following = resposta.following
        const avatar = resposta.avatar_url
        const link = resposta.html_url

        $('#name').text(name);
        $('#username').text(login);
        $('#repos').text(repos);
        $('#followers').text(followers);
        $('#following').text(following);
        $('#avatar').attr('src', avatar);
        $('#link').attr('href', link);
    })
})