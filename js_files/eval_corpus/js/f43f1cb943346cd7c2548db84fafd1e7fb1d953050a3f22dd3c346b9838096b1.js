
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [16,2147483647,4294967297,-196816941];
FuzzerInjectionPoint(5);
const v5 = f0();
FuzzerInjectionPoint(6);
const v8 = 64 + 64;
FuzzerInjectionPoint(7);
const v9 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    const v12 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(11);
    try { v12.reduce(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v20 = {

        valueOf(a15) {
FuzzerInjectionPoint(14);
            try { a15(f10, "p"); } catch (e) {}
FuzzerInjectionPoint(15);
            try { a15.valueOf(v8); } catch (e) {}
FuzzerInjectionPoint(16);
            const v18 = a15.constructor;
FuzzerInjectionPoint(17);
            try { v18("p"); } catch (e) {}
FuzzerInjectionPoint(18);
            return v9;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    const v21 = v20.valueOf(v20);
FuzzerInjectionPoint(22);
    const v22 = v21 + v21;
FuzzerInjectionPoint(23);
    for (let i25 = 0, i26 = 10;

        (() => {
FuzzerInjectionPoint(25);
            i25 <= i25;
FuzzerInjectionPoint(26);
            i25 / i25;
FuzzerInjectionPoint(27);
            v9.length ||= v8;
FuzzerInjectionPoint(28);
            let v29;
FuzzerInjectionPoint(29);
            try { v29 = v21.m(v4, v5); } catch (e) {}
FuzzerInjectionPoint(30);
            v29 ?? v29;
FuzzerInjectionPoint(31);
            return i26;
FuzzerInjectionPoint(32);
        })();

        (() => {
FuzzerInjectionPoint(34);
            i25 << i25;
FuzzerInjectionPoint(35);
            try { Float32Array.every(v22); } catch (e) {}
FuzzerInjectionPoint(36);
            i26--;
FuzzerInjectionPoint(37);
        })()) {
FuzzerInjectionPoint(38);
        Math.acosh(v12);
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    let v41 = v21[6];
FuzzerInjectionPoint(41);
    v41++;
FuzzerInjectionPoint(42);
    for (let v43 = 0; v43 < 5; v43++) {
FuzzerInjectionPoint(43);
        v11[v43];
FuzzerInjectionPoint(44);
        WeakMap.name.codePointAt(v41);
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    return v22;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f10();
FuzzerInjectionPoint(49);
f10.call();
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(51);
f10();