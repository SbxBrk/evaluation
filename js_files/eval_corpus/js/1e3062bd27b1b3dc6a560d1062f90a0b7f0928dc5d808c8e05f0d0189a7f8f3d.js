
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-1000000.0,-Infinity];
FuzzerInjectionPoint(2);
6 >> 6;
FuzzerInjectionPoint(3);
-14115n / -14115n;
FuzzerInjectionPoint(4);
function f12() {
FuzzerInjectionPoint(5);
    let v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    const v14 = {};
FuzzerInjectionPoint(7);
    for (let i17 = 0, i18 = 10;

        i17 < i18;

        (() => {
FuzzerInjectionPoint(10);
            const v22 = i18 >>> i18;
FuzzerInjectionPoint(11);
            v22 & v22;
FuzzerInjectionPoint(12);
            i17++;
FuzzerInjectionPoint(13);
        })()) {
FuzzerInjectionPoint(14);
        v13 = v14;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(17);
        function f29() {
FuzzerInjectionPoint(18);
            const v30 = v27 ? v27 : 901183.0124282748;
FuzzerInjectionPoint(19);
            ("number").localeCompare(v27);
FuzzerInjectionPoint(20);
            const v35 = typeof v14.e;
FuzzerInjectionPoint(21);
            const v36 = v35.split;
FuzzerInjectionPoint(22);
            try { v36(v30, v35); } catch (e) {}
FuzzerInjectionPoint(23);
            v35 === "number";
FuzzerInjectionPoint(24);
            for (let v40 = 0; v40 < 5; v40++) {
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
            return v13;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f12();
FuzzerInjectionPoint(31);
f12();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(33);
f12();