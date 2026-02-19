
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v5 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(4);
    v5.length = v5;
FuzzerInjectionPoint(5);
    v5.call(4294967296);
FuzzerInjectionPoint(6);
    const v7 = [4294967296];
FuzzerInjectionPoint(7);
    const v16 = {

        valueOf(a9) {
FuzzerInjectionPoint(9);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(10);
            let v12 = 1.821795989686298e+307;
FuzzerInjectionPoint(11);
            for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(12);
                try { ("toSorted").match(...v13); } catch (e) {}
FuzzerInjectionPoint(13);
                --v12;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            %VerifyType(v7);
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v16.valueOf();
FuzzerInjectionPoint(19);
    Date.UTC(1693975265);
FuzzerInjectionPoint(20);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(21);
        v22 >>> v22;
FuzzerInjectionPoint(22);
        function f25() {
FuzzerInjectionPoint(23);
            const v26 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(24);
            for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(25);
                901183.0124282748 & v27;
FuzzerInjectionPoint(26);
                const v29 = v26[v27];
FuzzerInjectionPoint(27);
                v29 * v26;
FuzzerInjectionPoint(28);
                const v31 = v26 != v29;
FuzzerInjectionPoint(29);
                v31 || v31;
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
            return f25;
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        f25();
FuzzerInjectionPoint(34);
        %OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(35);
        v2[v22];
FuzzerInjectionPoint(36);
        /Aa|bc/mdi;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f1();
FuzzerInjectionPoint(40);
f1();
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(42);
f1();