
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

const v1 = f0();

const v2 = [0.84504801421488,-867.4900241328431,0.5600754607345033,0.7372476051058515,4.0,1e-15,611.6759548916459];

const v4 = new Int16Array(v2);

function f5() {

    const v7 = /x6[\11a]/sgiy;

    const v8 = /Cabc|def|ghi/muiy;

    function f9(a10, a11, a12, a13) {

        a10.c = a10;

        function f14(a15, a16, a17) {

            return a13;

        }

        f14(a10, v1);

        return v1;

    }

    f9(v8);

    const v21 = this.DisposableStack;

    const v22 = new v21(204, v7, this, v2, this);

    f9(v7);

    new Uint16Array(v22, this, v8);

    const v26 = new Uint16Array(204);

    let v27 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];

    function f28() {

        let v29 = /a\S/dvy;

        ({"length":v29,...v27} = v4);

        v26[v29] = v29;

        return v29;

    }

    let v30 = f28();

    v30--;

    let [v32,v33] = v2;

    const v34 = { value: v21 };

    f28();

    return v2;

}

f5();

f5();

%OptimizeMaglevOnNextCall(f5);

f5();