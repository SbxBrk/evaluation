
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { 5: 0 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0();
FuzzerInjectionPoint(5);
const v4 = f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    const v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    const v12 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(10);
    v12.length = v12;
FuzzerInjectionPoint(11);
    v12.call(v4);
FuzzerInjectionPoint(12);
    const v14 = [4294967296];
FuzzerInjectionPoint(13);
    const v23 = {

        valueOf(a16) {
FuzzerInjectionPoint(15);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(16);
            let v19 = 1.821795989686298e+307;
FuzzerInjectionPoint(17);
            for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(18);
                try { ("toSorted").match(...v20); } catch (e) {}
FuzzerInjectionPoint(19);
                --v19;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            %VerifyType(v14);
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    v23.valueOf();
FuzzerInjectionPoint(25);
    Date.UTC(1693975265);
FuzzerInjectionPoint(26);
    for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(27);
        const v29 = v28 >>> v28;
FuzzerInjectionPoint(28);
        function f31() {
FuzzerInjectionPoint(29);
            const v32 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(30);
            for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(31);
                v29 & v33;
FuzzerInjectionPoint(32);
                const v35 = v32[v33];
FuzzerInjectionPoint(33);
                v35 * v32;
FuzzerInjectionPoint(34);
                const v37 = v32 != v35;
FuzzerInjectionPoint(35);
                v37 || v37;
FuzzerInjectionPoint(36);
            }
FuzzerInjectionPoint(37);
            return f31;
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        f31();
FuzzerInjectionPoint(40);
        v9[v28];
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f8();
FuzzerInjectionPoint(44);
f8();
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(46);
f8();
FuzzerInjectionPoint(47);
const v44 = {};
FuzzerInjectionPoint(48);
function f45(a46, a47) {
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
v44.get = f45;