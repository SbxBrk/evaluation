
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [-137649.63146436738,2.2250738585072014e-308,7.526579457760253,4.0,-401637.7778404321];
FuzzerInjectionPoint(3);
    return /qa||bc/mudsgiy.toString.apply(v3);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Date.toString = f0;
FuzzerInjectionPoint(6);
const v9 = WeakMap.constructor;
FuzzerInjectionPoint(7);
try { v9(Date); } catch (e) {}
FuzzerInjectionPoint(8);