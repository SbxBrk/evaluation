
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [255,512,0];
FuzzerInjectionPoint(2);
const v1 = [3,3,12,52910,2010567386,7234,-4294967297,512,-13,6];
FuzzerInjectionPoint(3);
let v2 = 1000000000000.0;
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        const v6 = v4[v5];
FuzzerInjectionPoint(8);
        if (!(v0 <= v1)) {
FuzzerInjectionPoint(9);
            v2 = v6;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        delete v4[v6];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);