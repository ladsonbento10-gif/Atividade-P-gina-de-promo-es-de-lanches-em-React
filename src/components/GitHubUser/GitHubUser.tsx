import { useEffect, useState } from 'react';
import type { GitHubUserProps } from '../../interfaces/GitHubUserProps';
import { fetchGitHubUser } from '../../services/ClientGitHub';
import './GitHubUser.css';

const GitHubUser: React.FC<GitHubUserProps> = ({username}) =>{
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [user, setUserDate] = useState<any | null>(null);
    const [loading, setLoading] = useState<boolean | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() =>{
        fetchGitHubUser(username).then(response =>{
                setUserDate(response.data);
                setLoading(false);
            })
            .catch(error =>{
                setError(error.message);
                setLoading(false);
            });
        }, [username]);
        
    if(loading) return <div> Carregando...</div>;
    if(error) return <div> Erro: {error }</div>
    
    return(
        <>
            <div className="autor-card">
                <img src={user?.avatar_url} alt={`Avatar de ${username}`} width="100" />
                <h2>{user?.name}</h2>
                <p>{user?.bio}</p>
                <p>Seguidores: {user?.followers}</p>
                <p>Seguindo: {user?.following}</p>
            </div>
        </>
    );
};

export default GitHubUser;