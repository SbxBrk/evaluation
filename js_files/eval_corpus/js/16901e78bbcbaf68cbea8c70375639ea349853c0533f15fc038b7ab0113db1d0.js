
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static #n(a4, a5) {

        super.g;

    }

    #a;

    #valueOf(a8, a9) {

        return 5.0;

    }

}

let v10 = new WebAssembly.Tag({parameters: []});

v10.type();

const v12 = new C2();

const v13 = new C2();

new Float32Array(113);

const v18 = new Date();

v18.setTime();

[C2,C2,C2,5.0,v13];

[NaN,v12];

function F23(a25) {

    if (!new.target) { throw 'must be called with new'; }

}

const v28 = new Uint8ClampedArray(54109);

new F23(F23, ...v28, 4096);