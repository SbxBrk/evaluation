
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(4);
        ([-1.7976931348623157e+308,3.9057291015670597,-2.0,8.967077158478727,-372963.5471694883,-1000000.0,-953.4816129683481,-510052.8882779016,1000000000000.0,-0.8199139420072488])[2];
FuzzerInjectionPoint(5);
        const t4 = "dNd";
FuzzerInjectionPoint(6);
        t4[2699094064] -= v2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);