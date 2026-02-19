
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.632345470996982,1000.0,18436.477323698695,0.2890442249017492,0.27090648909334725,-2.0,1e-15,-663379.5184846723,111220.56595482514];

class C1 {

    constructor(a3, a4) {

        const v5 = this.constructor;

        try { new v5(); } catch (e) {}

        gc({ execution: "async" });

    }

}

const t8 = C1.constructor;

t8(v0);

const v13 = new C1(C1, C1);

const v28 = {

    toString(a15, a16, a17, a18) {

        function f19(a20, a21, a22, a23) {

            return ({ ...this }).testRunner.quit();

        }

        f19(f19, this, a18, a15);

        return v13;

    },

};

v28.toString();