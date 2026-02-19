
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    v3.g = v3;
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        v4 | v4;
FuzzerInjectionPoint(7);
        let v6 = v2[v4];
FuzzerInjectionPoint(8);
        v6--;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
2.220446049250313e-16 > 2.220446049250313e-16;
FuzzerInjectionPoint(17);
try { Proxy(7.163796379452442); } catch (e) {}
FuzzerInjectionPoint(18);
Int16Array.BYTES_PER_ELEMENT = Int16Array;
FuzzerInjectionPoint(19);
const t18 = "number";
FuzzerInjectionPoint(20);
t18[1] = "number";
FuzzerInjectionPoint(21);