
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    function f7() {
FuzzerInjectionPoint(3);
        return a4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Float32Array.constructor = f7;
FuzzerInjectionPoint(6);
    const t5 = Float32Array.constructor;
FuzzerInjectionPoint(7);
    const v9 = t5();
FuzzerInjectionPoint(8);
    if (v9) {
FuzzerInjectionPoint(9);
        const t8 = {};
FuzzerInjectionPoint(10);
        t8.c = Float64Array;
FuzzerInjectionPoint(11);
    } else {
FuzzerInjectionPoint(12);
        [Uint8Array,a4,2802,2802,v9];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3(f3);
FuzzerInjectionPoint(17);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(19);
        this.e();
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(21);
    }

    e = f3;

}
FuzzerInjectionPoint(24);
Object.defineProperty(Float64Array, "a", { configurable: true, enumerable: true, get: f3, set: f3 });
FuzzerInjectionPoint(25);
const v18 = new C13();
FuzzerInjectionPoint(26);
const v19 = v18.e;
FuzzerInjectionPoint(27);
v19(2802, v19, v18, v19);