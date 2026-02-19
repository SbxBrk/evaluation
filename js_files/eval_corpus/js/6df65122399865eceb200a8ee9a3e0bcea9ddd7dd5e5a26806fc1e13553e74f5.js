
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Math.trunc();
FuzzerInjectionPoint(2);
const v3 = [-865879.4747004735];
FuzzerInjectionPoint(3);
try { Float32Array.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(4);
try { Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(5);
Array();
FuzzerInjectionPoint(6);
function f12() {
FuzzerInjectionPoint(7);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(9);
        [v13[v14]];
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v3[9] ^= v2;
FuzzerInjectionPoint(12);
    function f17(a18) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f19(a20, a21, a22, a23) {
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f12();
FuzzerInjectionPoint(18);
f12();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(20);
f12();
FuzzerInjectionPoint(21);