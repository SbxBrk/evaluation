
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return {};
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
let v9 = f4();
FuzzerInjectionPoint(7);
const v10 = [-865879.4747004735];
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(10);
        v13 - v13;
FuzzerInjectionPoint(11);
        const v15 = [-865879.4747004735];
FuzzerInjectionPoint(12);
        function f16() {
FuzzerInjectionPoint(13);
            const v18 = Uint8Array.bind();
FuzzerInjectionPoint(14);
            const v19 = v18.apply;
FuzzerInjectionPoint(15);
            const v21 = new Set();
FuzzerInjectionPoint(16);
            try { BigInt64Array.from(); } catch (e) {}
FuzzerInjectionPoint(17);
            v21[0];
FuzzerInjectionPoint(18);
            try { v19(); } catch (e) {}
FuzzerInjectionPoint(19);
            v18.name;
FuzzerInjectionPoint(20);
            function f27() {
FuzzerInjectionPoint(21);
                const v29 = ([536870912,4])[1];
FuzzerInjectionPoint(22);
                v29 | v29;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            f27();
FuzzerInjectionPoint(25);
            %OptimizeMaglevOnNextCall(f27);
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f16();
FuzzerInjectionPoint(28);
        f16();
FuzzerInjectionPoint(29);
        f16();
FuzzerInjectionPoint(30);
        function f35(a36) {
FuzzerInjectionPoint(31);
            const v40 = {

                a: v13,

                ...v15,

                get f() {
FuzzerInjectionPoint(35);
                },

                set a(a39) {
FuzzerInjectionPoint(37);
                    super[a39] = this;
FuzzerInjectionPoint(38);
                },

            };
FuzzerInjectionPoint(40);
            ({ 105: Symbol })[105];
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        f35();
FuzzerInjectionPoint(43);
        try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(44);
        class C47 {

            static {
FuzzerInjectionPoint(46);
                function f49() {
FuzzerInjectionPoint(47);
                    return f49;
FuzzerInjectionPoint(48);
                }
FuzzerInjectionPoint(49);
                function f50(a51) {
FuzzerInjectionPoint(50);
                }
FuzzerInjectionPoint(51);
                const v52 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(52);
                new Proxy(v52, {});
FuzzerInjectionPoint(53);
                Object.defineProperty(this, -2, { enumerable: true, get: f49, set: f50 });
FuzzerInjectionPoint(54);
            }

        }
FuzzerInjectionPoint(56);
        `e${0.01916964444945002}bigint${-677348.0286349363}symbol`;
FuzzerInjectionPoint(57);
        v9--;
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    const v64 = {

        a: -4294967295,

        ...v10,

        get f() {
FuzzerInjectionPoint(63);
        },

        c: -163530867,

        [-869939044]: Symbol,

        ...v10,

        a: -4294967295,

        3789: "name",

        set b(a63) {
FuzzerInjectionPoint(70);
        },

    };
FuzzerInjectionPoint(72);
    v64[0] = v64;
FuzzerInjectionPoint(73);
    Symbol();
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
f11();
FuzzerInjectionPoint(76);
f11();
FuzzerInjectionPoint(77);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(78);
f11();