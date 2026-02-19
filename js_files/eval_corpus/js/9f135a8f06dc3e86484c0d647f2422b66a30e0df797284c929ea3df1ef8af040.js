
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    } catch(e2) {
FuzzerInjectionPoint(5);
        const v3 = /((((.).).).)/udsy;
FuzzerInjectionPoint(6);
        try { ("268435440").replace(v3); } catch (e) {}
FuzzerInjectionPoint(7);
        [1000000000.0,0.07058315969353912,-1.7343258459008525e+308,NaN,-1000.0,-8.576878439881376];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f7(a8) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);