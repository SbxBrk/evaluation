
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,-7.830108226369228,-5.847691283742794e+307,-242.54650287602544,4.0,1000000.0,6.131769061783064,-1.0];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    try { a6(); } catch (e) {}
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
            v11++;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return Array;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Array.toString = f10;
FuzzerInjectionPoint(14);
    let v13;
FuzzerInjectionPoint(15);
    try { v13 = Array.toString(); } catch (e) {}
FuzzerInjectionPoint(16);
    v13.fromAsync(v0).finally(v13);
FuzzerInjectionPoint(17);
    return a5;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v16 = f4(f1, f4);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(21);
f4(v16, f1, v16);
FuzzerInjectionPoint(22);