
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v3 = -163530867;
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    -(v3--);
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        a10.d = a10;
FuzzerInjectionPoint(7);
        (a10 ?? a10).name;
FuzzerInjectionPoint(8);
        return a10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(0.6605149937330983, Array, f7);
FuzzerInjectionPoint(11);
    return f7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);