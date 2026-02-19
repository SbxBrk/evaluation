
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 127;
FuzzerInjectionPoint(2);
const v2 = v1--;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    const v7 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(6);
    const v8 = v7.constructor;
FuzzerInjectionPoint(7);
    try { new v8(v7); } catch (e) {}
FuzzerInjectionPoint(8);
    v7.length = v7;
FuzzerInjectionPoint(9);
    const v10 = v7.call(4294967296);
FuzzerInjectionPoint(10);
    let v11;
FuzzerInjectionPoint(11);
    try { v11 = v10.toExponential(4294967296); } catch (e) {}
FuzzerInjectionPoint(12);
    const v12 = [4294967296];
FuzzerInjectionPoint(13);
    const v19 = {

        valueOf(a14) {
FuzzerInjectionPoint(15);
            const v15 = a14 ?? a14;
FuzzerInjectionPoint(16);
            const v16 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(17);
            try { v16.unshift(WeakSet); } catch (e) {}
FuzzerInjectionPoint(18);
            Object.defineProperty(v12, 102, { writable: true, configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(19);
            for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            return v15;
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    v19.valueOf(v11, v19.valueOf(), v2);
FuzzerInjectionPoint(25);
    for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(26);
        function f24() {
FuzzerInjectionPoint(27);
            const v25 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(28);
            v25.flat();
FuzzerInjectionPoint(29);
            for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(30);
                const v28 = v25[v27];
FuzzerInjectionPoint(31);
                const v29 = v28 * v25;
FuzzerInjectionPoint(32);
                v29 >>> v29;
FuzzerInjectionPoint(33);
                v28 || v28;
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            return f24;
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
        f24();
FuzzerInjectionPoint(38);
        %OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(39);
        v4[1693975265];
FuzzerInjectionPoint(40);
        try { WeakMap.call(); } catch (e) {}
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    return WeakSet;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f3();
FuzzerInjectionPoint(45);
f3();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(47);
f3();