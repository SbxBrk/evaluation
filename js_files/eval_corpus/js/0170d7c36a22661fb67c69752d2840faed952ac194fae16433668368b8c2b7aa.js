
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = new Uint32Array();
FuzzerInjectionPoint(2);
[-30303,60025,1139753831,43184,44827,-65535,128,-5,16,65537];
FuzzerInjectionPoint(3);
[268435441,31036,0,57026,-276791429,-9223372036854775808,1265019242,-1024,9,61267];
FuzzerInjectionPoint(4);
[645011029];
FuzzerInjectionPoint(5);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(6);
    function f16(a17, a18, a19) {
FuzzerInjectionPoint(7);
        function f20() {
FuzzerInjectionPoint(8);
            for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(9);
                function F23(a25, a26) {
FuzzerInjectionPoint(10);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
                    const t10 = a25.split.constructor;
FuzzerInjectionPoint(12);
                    t10();
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
                this.console.trace();
FuzzerInjectionPoint(15);
                new F23("-5");
FuzzerInjectionPoint(16);
                delete Float64Array[F23];
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            v8[a17] -= 6;
FuzzerInjectionPoint(19);
            return a19;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f20();
FuzzerInjectionPoint(22);
        return f16;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f16();
FuzzerInjectionPoint(25);
    Reflect.construct(f16, [a13,Reflect,f12]);
FuzzerInjectionPoint(26);
    return f12;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f12();
FuzzerInjectionPoint(29);
f12();
FuzzerInjectionPoint(30);