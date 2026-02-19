
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 64 + 64;
FuzzerInjectionPoint(2);
const v3 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    const v6 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(6);
    const v13 = {

        valueOf(a8) {
FuzzerInjectionPoint(8);
            try { a8.valueOf(v2); } catch (e) {}
FuzzerInjectionPoint(9);
            const v10 = a8.constructor;
FuzzerInjectionPoint(10);
            let v11;
FuzzerInjectionPoint(11);
            try { v11 = v10("p"); } catch (e) {}
FuzzerInjectionPoint(12);
            try { v11.trimLeft(); } catch (e) {}
FuzzerInjectionPoint(13);
            return v3;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    const v14 = v13.valueOf(v13);
FuzzerInjectionPoint(17);
    const v15 = v14 + v14;
FuzzerInjectionPoint(18);
    for (let i18 = 0, i19 = 10;

        (() => {
FuzzerInjectionPoint(20);
            i18 / i18;
FuzzerInjectionPoint(21);
            const v21 = i19 * i19;
FuzzerInjectionPoint(22);
            v21 % v21;
FuzzerInjectionPoint(23);
            return i19;
FuzzerInjectionPoint(24);
        })();

        (() => {
FuzzerInjectionPoint(26);
            try { Float32Array.every(v15); } catch (e) {}
FuzzerInjectionPoint(27);
            i19--;
FuzzerInjectionPoint(28);
        })()) {
FuzzerInjectionPoint(29);
        Math.acosh(v6);
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    let v32 = v14[6];
FuzzerInjectionPoint(32);
    v32++;
FuzzerInjectionPoint(33);
    for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(34);
        v5[v34];
FuzzerInjectionPoint(35);
        WeakMap.name.codePointAt(v32);
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f4.call();
FuzzerInjectionPoint(39);
f4();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(41);
f4();