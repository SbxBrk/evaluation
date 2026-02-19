
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
const v2 = new Uint8ClampedArray();
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
        ([4,-61572,9,1957989437,1073741824,128,-2]).push(a8, a9);
FuzzerInjectionPoint(6);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return {};
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let v15;
FuzzerInjectionPoint(11);
    try { v15 = f7(a5, f3, v0); } catch (e) {}
FuzzerInjectionPoint(12);
    v2[9] = v15;
FuzzerInjectionPoint(13);
    try { undefined.getUint16(); } catch (e) {}
FuzzerInjectionPoint(14);
    v0.length = 19140;
FuzzerInjectionPoint(15);
    return f7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3(v0, v0, Uint8ClampedArray);
FuzzerInjectionPoint(18);
f3(v0, v2, v0);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3(f3, f3, v0);
FuzzerInjectionPoint(21);