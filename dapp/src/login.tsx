import { useConnect, useConnectors } from 'wagmi'

function Login() {
  const { connect, error } = useConnect()
  const connectors = useConnectors()

    return (
        <div className='/container px-4 py-5'>
            <div className='row flex-lg-row-reverse align-items-center g-5 py-5'>
                <div className='col-6'>
                    <img
                        src="https://s2-gshow.glbimg.com/qHjQbhoXnOkZIRuhrHozTpu5V_M=/0x0:300x300/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2023/y/a/bYAro8T5ym26dVT1lX0Q/prova-do-lider.png"
                        className='d-block mx-lg-auto img-fluid'
                        width='700'
                        height='500'/>
                </div>
                <div className='col-6'>
                    <h1 className='display-5 fw-bold text-body-emphasis lh-1 mb-3'>Webbb3</h1>
                    <p className='lead'>Votação on-chain do BBB.</p>
                    <p className='lead mb-3'>Autentique-se com sua carteira e deixe o seu voto para o próximo paredão.</p>
                    <div>
                        <button 
                            type='button' 
                            onClick={() => connect({ connector: connectors[0]})}
                            className='btn btn-primary btn-lg px-4 me-2'>
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQphwLzRDakG6JSViYg3TAA7i1oYLdOM2hHgQ&s" width="64" className='me-3' />
                            Conectar com Metamask
                        </button>
                    </div>
                    <p className='message'>{error ? error.message : ""}</p>
                </div>
            </div>
        </div>
    )
}

export default Login
