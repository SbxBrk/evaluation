
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = -2147483647;

v4++;

function f6() {

    class C7 {

        static {
FuzzerInjectionPoint(6);
            super.e >>= -1962929355;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = [];

function F13(a15, a16, a17) {

    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    const v18 = this.constructor;

    try { new v18(v4, a17, this); } catch (e) {}
FuzzerInjectionPoint(15);
    a15[0];

    this.c = undefined;

    a17.h = undefined;

    this.f = v4;

}

new F13(536870888, 536870888, v11);

new F13(v4, v11, 536870888);

const v25 = { maxByteLength: 257 };