
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    n(a4) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
let v7 = 0.10621942121589822;
FuzzerInjectionPoint(6);
let v11 = new Uint16Array(1000);
FuzzerInjectionPoint(7);
[v11] = v11;
FuzzerInjectionPoint(8);
function f14() {
FuzzerInjectionPoint(9);
    const v15 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(11);
        const v17 = v15[v16];
FuzzerInjectionPoint(12);
        const v18 = v17 / v17;
FuzzerInjectionPoint(13);
        if (v15 >= v7) {
FuzzerInjectionPoint(14);
            v7 = v18;
FuzzerInjectionPoint(15);
        } else {
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f14;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const t19 = f14();
FuzzerInjectionPoint(21);
t19();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(23);
f14();