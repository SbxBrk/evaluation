
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5) {
FuzzerInjectionPoint(2);
    a5.prototype = a5;
FuzzerInjectionPoint(3);
    ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString(a5, Math);
FuzzerInjectionPoint(4);
    const v8 = a5 - a5;
FuzzerInjectionPoint(5);
    v8 - v8;
FuzzerInjectionPoint(6);
    const v18 = {

        3: a5,

        ..."eTr",

        __proto__: a5,

        valueOf(a11, a12) {
FuzzerInjectionPoint(11);
            %VerifyType(a5);
FuzzerInjectionPoint(12);
            return a12;
FuzzerInjectionPoint(13);
        },

        o(a14, a15) {
FuzzerInjectionPoint(15);
            return a15;
FuzzerInjectionPoint(16);
        },

        [255](a17) {
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    v18[3] = v18;
FuzzerInjectionPoint(21);
    return "eTr";
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f4(f4);
FuzzerInjectionPoint(24);
f4(Math);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(26);
f4("bigint");