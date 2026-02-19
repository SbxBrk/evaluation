
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
        v2[4] <<= 0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(v0);
FuzzerInjectionPoint(8);
    const v7 = [f1,f1];
FuzzerInjectionPoint(9);
    const v10 = {

        valueOf(a9) {
FuzzerInjectionPoint(11);
            %VerifyType(v7);
FuzzerInjectionPoint(12);
            return a9;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(16);
        function f12() {
FuzzerInjectionPoint(17);
            const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(18);
            for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(19);
                v13[v14];
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            return f12;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        f12();
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return f1;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(30);
f1();