
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.84504801421488,-867.4900241328431,0.5600754607345033,0.7372476051058515,4.0,1e-15,611.6759548916459];

const v1 = [-0.5409475751341102,-1.0,-Infinity,2.220446049250313e-16,4.0,210.3065126848328,1000.0,1000000000000.0,-1.5771813297283898e+308];

const v3 = new Int16Array(v0, v0, Int16Array);

function f4() {

    const v6 = /x6[\11a]/sgiy;

    const v7 = /Cabc|def|ghi/muiy;

    function f8(a9, a10, a11, a12) {

        a9.exec(a12);

        function f14(a15, a16, a17) {

            return a15;

        }

        f14.__defineSetter__;

    }

    f8(v7);

    const v21 = this.DisposableStack;

    const v22 = new v21();

    const v24 = this.d8.log;

    try { v24.getAndStop(Int16Array, v3, v7, f4, v24); } catch (e) {}

    f8(v7);

    f8(v6);

    const v29 = new Uint16Array(204);

    let v30 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];

    function f31() {

        let v32 = /a\S/dvy;

        ({"length":v32,...v30} = v3);

        v29[v32] = v32;

        return v32;

    }

    f31();

    v1[3] = v22;

    let [v34,v35] = v0;

    const v36 = { value: v21 };

    f31();

    return v7;

}

f4();

f4();

%OptimizeMaglevOnNextCall(f4);

f4();