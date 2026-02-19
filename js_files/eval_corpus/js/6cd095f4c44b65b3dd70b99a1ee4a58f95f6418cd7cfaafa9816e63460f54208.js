
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v22 = {

        ["PI"](a7, a8) {
FuzzerInjectionPoint(4);
            const v9 = "PI" | a8;
FuzzerInjectionPoint(5);
            function f10(a11, a12, a13) {
FuzzerInjectionPoint(6);
                v9 << a5.__proto__;
FuzzerInjectionPoint(7);
                let v16;
FuzzerInjectionPoint(8);
                try { v16 = new a4(a11); } catch (e) {}
FuzzerInjectionPoint(9);
                +"PI";
FuzzerInjectionPoint(10);
                for (let v18 = 0; v18 < 100; v18++) {
FuzzerInjectionPoint(11);
                    f10(v16, v16, v9);
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                const v20 = %WasmArray();
FuzzerInjectionPoint(14);
                return a8;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            return f10(a4, "894652397", f10);
FuzzerInjectionPoint(17);
        },

        129: a4,

    };
FuzzerInjectionPoint(20);
    return v22;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f3("PI", "return");
FuzzerInjectionPoint(23);
f3("894652397", f3("PI", "return"));
FuzzerInjectionPoint(24);
class C32 {

}
FuzzerInjectionPoint(26);
class C33 extends C32 {

}
FuzzerInjectionPoint(28);
function f34(a35, a36, a37, a38) {
FuzzerInjectionPoint(29);
    return { __proto__: C33, ["894652397"]: a35 };
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
try {
FuzzerInjectionPoint(32);
} catch(e40) {
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
function F42(a44, a45, a46) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
    const v47 = this.constructor;
FuzzerInjectionPoint(37);
    try { new v47(a46, a44, a46); } catch (e) {}
FuzzerInjectionPoint(38);
    new a46(C32, F42);
FuzzerInjectionPoint(39);
    try {
FuzzerInjectionPoint(40);
    } catch(e50) {
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
new F42("f", "f", C33);
FuzzerInjectionPoint(44);
class C52 {

    static {
FuzzerInjectionPoint(46);
    }

    #n(a55, a56) {
FuzzerInjectionPoint(48);
        if (F42 !== a56) {
FuzzerInjectionPoint(49);
        } else {
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
    }

}