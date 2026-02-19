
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
        const v10 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(10);
        v10[9] = v10;
FuzzerInjectionPoint(11);
        [v10];
FuzzerInjectionPoint(12);
        const t11 = {};
FuzzerInjectionPoint(13);
        t11.c = Float64Array;
FuzzerInjectionPoint(14);
    } else {
FuzzerInjectionPoint(15);
        [Uint8Array,a4,2802,2802,v9];
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return Float64Array;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3(f3);
FuzzerInjectionPoint(20);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(22);
        this.e(a17, Uint8Array, this);
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(24);
    }

    e = f3;

}
FuzzerInjectionPoint(27);
Object.defineProperty(Float64Array, "a", { configurable: true, enumerable: true, get: f3, set: f3 });
FuzzerInjectionPoint(28);
const v20 = new C15();
FuzzerInjectionPoint(29);
const t28 = v20.e;
FuzzerInjectionPoint(30);
t28();