
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        [4294967295](a3, a4) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7) {
FuzzerInjectionPoint(8);
    const v11 = {

        get g() {
FuzzerInjectionPoint(10);
        },

        set f(a10) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C12 extends f0 {

    set c(a14) {
FuzzerInjectionPoint(17);
    }

    #valueOf(a16, a17, a18) {
FuzzerInjectionPoint(19);
        ++a16;
FuzzerInjectionPoint(20);
        function f20() {
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
class C21 extends C12 {

    static set f(a23) {
FuzzerInjectionPoint(26);
        const v24 = {};
FuzzerInjectionPoint(27);
        const v25 = {};
FuzzerInjectionPoint(28);
        const v26 = {};
FuzzerInjectionPoint(29);
        const v27 = {};
FuzzerInjectionPoint(30);
    }

}
FuzzerInjectionPoint(32);
function f28() {
FuzzerInjectionPoint(33);
    const v30 = {

        get b() {
FuzzerInjectionPoint(35);
        },

    };
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
function f31() {
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
class C33 {

    static #o(a35, a36) {
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
function f40(a41, a42, a43) {
FuzzerInjectionPoint(45);
    let v44 = 1.6578715302945435e+308 << a41;
FuzzerInjectionPoint(46);
    v44--;
FuzzerInjectionPoint(47);
    v44--;
FuzzerInjectionPoint(48);
    const v47 = v44 >>> 2147483649;
FuzzerInjectionPoint(49);
    function F48() {
FuzzerInjectionPoint(50);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(51);
        function f50(a51) {
FuzzerInjectionPoint(52);
        }
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    for (const v53 in this) {
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    const v54 = { [-65537]: v47 };
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
try { f40(2147483649, 1.6578715302945435e+308, "9007199254740990"); } catch (e) {}
FuzzerInjectionPoint(59);
f40();
FuzzerInjectionPoint(60);
%OptimizeFunctionOnNextCall(f40);
FuzzerInjectionPoint(61);
f40();