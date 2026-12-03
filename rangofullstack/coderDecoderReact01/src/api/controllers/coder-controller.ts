import { $api, config } from "..";

export const getCommon = () => {
    return $api.get('/hello', { headers: config() });
}

export const getEncode = (body: { text: string }) => {
    return $api.post('/coder/encode', body, { headers: config() } )
}
export const getDefcode = (body: { resu: string}) => {
    return $api.post('/coder/defcode', body, {headers: config() } )
}
