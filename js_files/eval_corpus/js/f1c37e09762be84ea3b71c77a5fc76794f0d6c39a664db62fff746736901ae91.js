
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.5712877199930222,1000000000000.0,-4.0];
FuzzerInjectionPoint(2);
const v2 = [-1000000000000.0,-1e-15,-710.7609880979409,-29758.767090838635,-1.0,46.517938208465466,0.900644239355634,1000000000000.0,701.0189126390339,0.27567473905417006];
FuzzerInjectionPoint(3);
const v3 = [819420.1523092336,-1000000000000.0,7.578071153523442e+307,-2.0,5.0];
FuzzerInjectionPoint(4);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    const v10 = {

        [a8]: v1,

        get g() {
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f4();
FuzzerInjectionPoint(14);
const v12 = f4();
FuzzerInjectionPoint(15);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(16);
    const v40 = {

        o(a18, a19) {
FuzzerInjectionPoint(18);
            this.undefined();
FuzzerInjectionPoint(19);
            return a14;
FuzzerInjectionPoint(20);
        },

        [a14](a22, a23) {
FuzzerInjectionPoint(22);
            function f24() {
FuzzerInjectionPoint(23);
                const v25 = [268435456,1575558225,37116,-246750009,-2147483647,536870912,47033,1024,-333751300,-4294967297];
FuzzerInjectionPoint(24);
                const v27 = 65536n ^ 65536n;
FuzzerInjectionPoint(25);
                const v32 = {

                    __proto__: this,

                    a: v11,

                    [a22]: v12,

                    2147483648: v3,

                    [v25](a29, a30, a31) {
FuzzerInjectionPoint(31);
                    },

                };
FuzzerInjectionPoint(33);
                function F33(a35, a36) {
FuzzerInjectionPoint(34);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
                }
FuzzerInjectionPoint(36);
                new F33(v25, v27);
FuzzerInjectionPoint(37);
            }
FuzzerInjectionPoint(38);
            f24();
FuzzerInjectionPoint(39);
            f24();
FuzzerInjectionPoint(40);
        },

        __proto__: v2,

        h: WeakSet,

        10: a15,

        c: v11,

        [v1]: a16,

    };
FuzzerInjectionPoint(47);
    v40.o(v40, v12, f4, a14, v40);
FuzzerInjectionPoint(48);
    const v42 = v40.o();
FuzzerInjectionPoint(49);
    v40.undefined(v42, a16, v3, v42);
FuzzerInjectionPoint(50);
    return v12;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f13();
FuzzerInjectionPoint(53);
f13();
FuzzerInjectionPoint(54);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(55);
f13();