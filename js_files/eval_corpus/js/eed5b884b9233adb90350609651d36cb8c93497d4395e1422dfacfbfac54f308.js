
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(4294967296);
FuzzerInjectionPoint(4);
    const v7 = [4294967296,4294967296];
FuzzerInjectionPoint(5);
    const v10 = {

        valueOf(a9) {
FuzzerInjectionPoint(7);
            %VerifyType(v7);
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(12);
        const v12 = v2[v11];
FuzzerInjectionPoint(13);
        [v12,-163530867,v12];
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();