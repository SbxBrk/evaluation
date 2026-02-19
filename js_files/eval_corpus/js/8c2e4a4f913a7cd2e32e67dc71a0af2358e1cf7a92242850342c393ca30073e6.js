
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.DisposableStack;

const v2 = {};

const v3 = [this,this];

class C5 {

}

class C7 {

    constructor(a9, a10) {

        const v11 = {};

        function f12() {

            return a10;

        }

        v11.get = f12;

        const v14 = new Proxy(a10, v11);

        try { new v14(); } catch (e) {}

    }

}

const v16 = new C7(1073741823, C7);

const t17 = v16.constructor;

const v18 = new t17(Uint8Array, v3);

const t19 = v18.constructor;

const v20 = new t19(C5, C5);

const t21 = v20.constructor;

new t21(v2, v1);