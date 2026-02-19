
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = [1371822476,9007199254740991,65537,-15,268435456,-1050694879,-4294967295];
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        let v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
        v6[5] = undefined;
FuzzerInjectionPoint(6);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
            v6[v7];
FuzzerInjectionPoint(8);
            v6 = v4;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return v6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v9 = f5();
FuzzerInjectionPoint(13);
    v9.e = v9;
FuzzerInjectionPoint(14);
    f5();
FuzzerInjectionPoint(15);
    return f5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v11 = f0();
FuzzerInjectionPoint(18);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(20);
        const t19 = this.e;
FuzzerInjectionPoint(21);
        t19();
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
        f0(a15, v11);
FuzzerInjectionPoint(24);
    }

    e = f0;

}
FuzzerInjectionPoint(27);
new C12(C12, v11);