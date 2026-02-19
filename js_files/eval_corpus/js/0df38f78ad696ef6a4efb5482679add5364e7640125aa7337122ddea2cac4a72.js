
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = 0.21629463354314415;
FuzzerInjectionPoint(3);
    "number" == "number";
FuzzerInjectionPoint(4);
    const v18 = {

        h: "number",

        c: v2,

        ..."undefined",

        [v2](a6, a7) {
FuzzerInjectionPoint(9);
            try { ("number").padEnd(a6, "undefined"); } catch (e) {}
FuzzerInjectionPoint(10);
            const t1 = "undefined";
FuzzerInjectionPoint(11);
            t1[3] = new.target;
FuzzerInjectionPoint(12);
            Math.sin(-19006);
FuzzerInjectionPoint(13);
            Math.round(0.35272627047817073);
FuzzerInjectionPoint(14);
            v2--;
FuzzerInjectionPoint(15);
            Math.log1p(v2);
FuzzerInjectionPoint(16);
            return a7;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return v18;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
new Uint8ClampedArray(1424);
FuzzerInjectionPoint(25);
new BigInt64Array(512);
FuzzerInjectionPoint(26);
33 - 33;
FuzzerInjectionPoint(27);
new Uint32Array(33);
FuzzerInjectionPoint(28);
let v33 = 127;
FuzzerInjectionPoint(29);
v33--;
FuzzerInjectionPoint(30);
const v35 = new Array(v33);
FuzzerInjectionPoint(31);
function f36() {
FuzzerInjectionPoint(32);
    function f37() {
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    f37.name;
FuzzerInjectionPoint(35);
    try {
FuzzerInjectionPoint(36);
        const t35 = [-256,255,1163404567,-9223372036854775808,-1436162129,376180540,-8];
FuzzerInjectionPoint(37);
        t35[Symbol] = f37;
FuzzerInjectionPoint(38);
        [];
FuzzerInjectionPoint(39);
        Reflect.apply();
FuzzerInjectionPoint(40);
    } catch(e44) {
FuzzerInjectionPoint(41);
        e44.message = e44;
FuzzerInjectionPoint(42);
        function f46(a47) {
FuzzerInjectionPoint(43);
            a47 ?? a47;
FuzzerInjectionPoint(44);
            let v49 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(45);
            const v50 = new Int16Array();
FuzzerInjectionPoint(46);
            try { v50.some(f37); } catch (e) {}
FuzzerInjectionPoint(47);
            function f52() {
FuzzerInjectionPoint(48);
                let v53 = /a\S/dvy;
FuzzerInjectionPoint(49);
                ({"length":v53,...v49} = v50);
FuzzerInjectionPoint(50);
            }
FuzzerInjectionPoint(51);
            f52();
FuzzerInjectionPoint(52);
        }
FuzzerInjectionPoint(53);
        try { f46(v35); } catch (e) {}
FuzzerInjectionPoint(54);
        const v56 = f46();
FuzzerInjectionPoint(55);
        v56 ?? v56;
FuzzerInjectionPoint(56);
        f46();
FuzzerInjectionPoint(57);
        f46();
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
f36();
FuzzerInjectionPoint(61);
f36();
FuzzerInjectionPoint(62);
%OptimizeMaglevOnNextCall(f36);
FuzzerInjectionPoint(63);
const v62 = f36();
FuzzerInjectionPoint(64);
v62 ?? v62;