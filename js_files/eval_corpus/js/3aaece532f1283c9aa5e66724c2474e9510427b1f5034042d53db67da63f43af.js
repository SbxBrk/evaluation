
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 129n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        const v6 = new Date("HJm");
FuzzerInjectionPoint(6);
        v6?.getHours;
FuzzerInjectionPoint(7);
        function f8() {
FuzzerInjectionPoint(8);
            return v6;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        try { ("bigint").split(Float32Array, v0); } catch (e) {}
FuzzerInjectionPoint(11);
        Math.round();
FuzzerInjectionPoint(12);
        v3 << "HJm";
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);