
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F6(a8, a9) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v10 = [27100,3260,5];
FuzzerInjectionPoint(4);
    function f11() {
FuzzerInjectionPoint(5);
        const v12 = v10 === f11;
FuzzerInjectionPoint(6);
        const v14 = ([]).forEach;
FuzzerInjectionPoint(7);
        function f15(a16) {
FuzzerInjectionPoint(8);
            -Int8Array.length;
FuzzerInjectionPoint(9);
            arguments[0];
FuzzerInjectionPoint(10);
            function* f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(11);
                yield* Int8Array;
FuzzerInjectionPoint(12);
                return arguments;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            f22.constructor;
FuzzerInjectionPoint(15);
            f22(v14, 4294967297);
FuzzerInjectionPoint(16);
            const v29 = {};
FuzzerInjectionPoint(17);
            const v31 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(18);
            v31.length = v31;
FuzzerInjectionPoint(19);
            v31.apply(v31, arguments);
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f15();
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(23);
        f15();
FuzzerInjectionPoint(24);
        return v12;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    %OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(27);
    f11();
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
new F6(F6);
FuzzerInjectionPoint(30);
new F6();
FuzzerInjectionPoint(31);