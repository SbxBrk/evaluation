
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
            v6[v7];
FuzzerInjectionPoint(6);
            v6[v6] = "valueOf";
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        v6[5] = v6;
FuzzerInjectionPoint(9);
        return a1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Float32Array.constructor = f4;
FuzzerInjectionPoint(12);
    const v9 = Float32Array.constructor;
FuzzerInjectionPoint(13);
    try { v9(); } catch (e) {}
FuzzerInjectionPoint(14);
    return v9(f0, a2);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0, f0);
FuzzerInjectionPoint(17);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(19);
        this.e();
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
    }

    e = f0;

}
FuzzerInjectionPoint(24);
const v18 = new C13(C13, C13);
FuzzerInjectionPoint(25);
const t24 = v18.e;
FuzzerInjectionPoint(26);
t24();