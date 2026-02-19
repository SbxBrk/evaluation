
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [255,512,0];
FuzzerInjectionPoint(2);
const v1 = [3,3,12,52910,2010567386,7234,-4294967297,512,-13,6];
FuzzerInjectionPoint(3);
let v2 = 4.0;
FuzzerInjectionPoint(4);
const v3 = v2++;
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
        const v7 = v5[v6];
FuzzerInjectionPoint(9);
        if (!(v0 < v1)) {
FuzzerInjectionPoint(10);
            v2 = v7;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        delete v5[v7];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);