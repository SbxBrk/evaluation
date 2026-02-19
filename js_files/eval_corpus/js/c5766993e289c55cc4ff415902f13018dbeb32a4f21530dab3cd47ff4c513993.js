
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-65136,10000,-2147483649,-1006075312,9007199254740992];
FuzzerInjectionPoint(2);
[268435439,-13039,31089,2147483648,896520497];
FuzzerInjectionPoint(3);
[-9223372036854775808,-4];
FuzzerInjectionPoint(4);
function f13(a14) {
FuzzerInjectionPoint(5);
    const v15 = a14 + a14;
FuzzerInjectionPoint(6);
    const v18 = {

        [-4294967295](a17) {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    let v21 = -1024;
FuzzerInjectionPoint(11);
    const v22 = v21++;
FuzzerInjectionPoint(12);
    Math.expm1(v21);
FuzzerInjectionPoint(13);
    Math.log10(65535);
FuzzerInjectionPoint(14);
    Math.tan(~v22);
FuzzerInjectionPoint(15);
    Math.sign(65535);
FuzzerInjectionPoint(16);
    v15 << 1073741825;
FuzzerInjectionPoint(17);
    return f13;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f13();
FuzzerInjectionPoint(20);
f13();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(22);
f13();