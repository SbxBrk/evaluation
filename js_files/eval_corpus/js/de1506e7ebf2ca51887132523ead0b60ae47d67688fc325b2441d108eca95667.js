
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = 128 & 128;
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    const v6 = [536870912,4];
FuzzerInjectionPoint(7);
    function f7() {
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    for (let i10 = 0, i11 = 10;

        (() => {
FuzzerInjectionPoint(12);
            i11 + v4;
FuzzerInjectionPoint(13);
            const v13 = i10 + i10;
FuzzerInjectionPoint(14);
            v13 || v13;
FuzzerInjectionPoint(15);
            return i10;
FuzzerInjectionPoint(16);
        })();

        ) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v19 = v6[7];
FuzzerInjectionPoint(20);
    const v20 = v19 ?? v19;
FuzzerInjectionPoint(21);
    v20 ?? v20;
FuzzerInjectionPoint(22);
    function f22() {
FuzzerInjectionPoint(23);
        return f22;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    const v23 = [-6,536870889];
FuzzerInjectionPoint(26);
    try { v23.concat(); } catch (e) {}
FuzzerInjectionPoint(27);
    class C25 {

    }
FuzzerInjectionPoint(29);
    const v26 = new C25();
FuzzerInjectionPoint(30);
    const v27 = v26.constructor;
FuzzerInjectionPoint(31);
    const v28 = new v27();
FuzzerInjectionPoint(32);
    v28[0] = f0;
FuzzerInjectionPoint(33);
    const v33 = {

        set a(a30) {
FuzzerInjectionPoint(35);
            eval(v27);
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    function f34() {
FuzzerInjectionPoint(39);
        const v35 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(40);
        v35[0] = v35;
FuzzerInjectionPoint(41);
        for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(42);
            const v37 = v35[0];
FuzzerInjectionPoint(43);
            v37[0] = v37;
FuzzerInjectionPoint(44);
            v35[0][6];
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    f34();
FuzzerInjectionPoint(48);
    %OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(49);
    return f5;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f5();
FuzzerInjectionPoint(52);
const v42 = f5();
FuzzerInjectionPoint(53);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(54);
v42();