
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1371822476,9007199254740991,65537,-15,268435456,-1050694879,-4294967295];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    let v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    v3.splice(v2);
FuzzerInjectionPoint(6);
    v3[5] = v3;
FuzzerInjectionPoint(7);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
        v3[v5];
FuzzerInjectionPoint(9);
        v3 = v0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);