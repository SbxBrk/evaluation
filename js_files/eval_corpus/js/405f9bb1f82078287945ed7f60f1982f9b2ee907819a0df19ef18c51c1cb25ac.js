
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        function f2() {
FuzzerInjectionPoint(4);
            return f2;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v3 = [-429.98297313526894,-1.0,-1.2793268850589822e+308,1000000000000.0,8.223655358156329,-2.141731413345956e+307,0.889003536396455,-Infinity,0.39226531116494867];
FuzzerInjectionPoint(7);
        constructor.load;
FuzzerInjectionPoint(8);
        v3["forEach"](f2);
FuzzerInjectionPoint(9);
        return f1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f1();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);