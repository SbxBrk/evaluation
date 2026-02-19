
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    const v7 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(7);
    v7.length = v7;
FuzzerInjectionPoint(8);
    v7.call(f0);
FuzzerInjectionPoint(9);
    const v9 = [4294967296];
FuzzerInjectionPoint(10);
    const v18 = {

        valueOf(a11) {
FuzzerInjectionPoint(12);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(13);
            let v14 = 1.821795989686298e+307;
FuzzerInjectionPoint(14);
            for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(15);
                try { ("toSorted").match(...v15); } catch (e) {}
FuzzerInjectionPoint(16);
                --v14;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            %VerifyType(v9);
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    v18.valueOf();
FuzzerInjectionPoint(22);
    Date.UTC();
FuzzerInjectionPoint(23);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(24);
        const v23 = v22 >>> v22;
FuzzerInjectionPoint(25);
        function f24() {
FuzzerInjectionPoint(26);
            const v25 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(27);
            for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(28);
                v23 & v26;
FuzzerInjectionPoint(29);
                const v28 = v25[v26];
FuzzerInjectionPoint(30);
                v28 * v25;
FuzzerInjectionPoint(31);
                const v30 = v25 != v28;
FuzzerInjectionPoint(32);
                v30 || v30;
FuzzerInjectionPoint(33);
            }
FuzzerInjectionPoint(34);
            function f32() {
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            function f33() {
FuzzerInjectionPoint(37);
                f32 + f32;
FuzzerInjectionPoint(38);
            }
FuzzerInjectionPoint(39);
            f33();
FuzzerInjectionPoint(40);
            f33();
FuzzerInjectionPoint(41);
            %OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(42);
            f33();
FuzzerInjectionPoint(43);
            return f24;
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
        f24();
FuzzerInjectionPoint(46);
        v4[v22];
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f3();
FuzzerInjectionPoint(50);
f3();
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(52);
f3();