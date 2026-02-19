
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5() {
FuzzerInjectionPoint(2);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v9 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(4);
    v9.length = v9;
FuzzerInjectionPoint(5);
    v9.call(4294967296);
FuzzerInjectionPoint(6);
    const v11 = [4294967296];
FuzzerInjectionPoint(7);
    const v20 = {

        valueOf(a13) {
FuzzerInjectionPoint(9);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(10);
            let v16 = 1.821795989686298e+307;
FuzzerInjectionPoint(11);
            for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(12);
                try { ("toSorted").match(...v17); } catch (e) {}
FuzzerInjectionPoint(13);
                --v16;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            %VerifyType(v11);
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v20.valueOf();
FuzzerInjectionPoint(19);
    Date.UTC();
FuzzerInjectionPoint(20);
    for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(21);
        v25 >>> v25;
FuzzerInjectionPoint(22);
        function f28() {
FuzzerInjectionPoint(23);
            const v29 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(24);
            for (let v30 = 0; v30 < 5; v30++) {
FuzzerInjectionPoint(25);
                -v9;
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            Math.fround(v29);
FuzzerInjectionPoint(28);
            const v36 = (-65536) ** -65536;
FuzzerInjectionPoint(29);
            v36 * v36;
FuzzerInjectionPoint(30);
            Math.atanh(-2.0);
FuzzerInjectionPoint(31);
            for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(32);
                901183.0124282748 & v39;
FuzzerInjectionPoint(33);
                v29[v39];
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            return f28;
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
        f28();
FuzzerInjectionPoint(38);
        %OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(39);
        v6[v25];
FuzzerInjectionPoint(40);
        /Aa|bc/mdi;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f5();
FuzzerInjectionPoint(44);
f5();
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(46);
f5();