
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

const v2 = [0.3196718305520264,0.2273951684588078,394.2800010759365,Infinity,NaN,-3.0,-1.396897275446521e+308];

function f3(a4, a5, a6) {

    function f7() {

        const v8 = %WasmArray();

        %VerifyType(v2);

        function f9() {

            return v8;

        }

        ~gc;

        /[\p{Script_Extensions=Mongolian}&&\p{Number}]*/udy;

        /f*/viy;

        Math.imul(518114911, -64875);

        let v18 = -64875 ?? -413312.97085573035;

        v18--;

        const v20 = gc();

        [gc];

        [v0];

        [a5];

        delete a6?.[v20];

        const v25 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        Uint16Array(Int16Array(), v25);

        const v31 = { maxByteLength: 64 };

    }

    ("p").search(f7);

}

const v37 = new Worker(f3, { type: "function" });

v37.getMessage();