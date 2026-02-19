
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
const v2 = [v1];
FuzzerInjectionPoint(3);
const v3 = [v1];
FuzzerInjectionPoint(4);
let v4 = [v1,Map,Map,v3,v1];
FuzzerInjectionPoint(5);
class C5 extends Map {

    210 = v2;

    static 7;

    constructor(a7) {
FuzzerInjectionPoint(9);
        super(v1);
FuzzerInjectionPoint(10);
        new BigInt64Array(v1);
FuzzerInjectionPoint(11);
        new Uint8Array();
FuzzerInjectionPoint(12);
        new Int16Array(this, a7, a7);
FuzzerInjectionPoint(13);
    }

    [v3] = v2;

}
FuzzerInjectionPoint(16);
const v14 = new C5(v4);
FuzzerInjectionPoint(17);
const v15 = new C5(v3);
FuzzerInjectionPoint(18);
v4 = v2;
FuzzerInjectionPoint(19);
v14 < v1;
FuzzerInjectionPoint(20);
try {
FuzzerInjectionPoint(21);
    C5.n(Map, v3, C5, v15);
FuzzerInjectionPoint(22);
} catch(e18) {
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new C5(v2);
FuzzerInjectionPoint(25);
new Uint8Array(143);
FuzzerInjectionPoint(26);
new Float64Array(125);
FuzzerInjectionPoint(27);
new Int8Array(256);
FuzzerInjectionPoint(28);
function f29() {
FuzzerInjectionPoint(29);
    let v30 = -663532.7850352083;
FuzzerInjectionPoint(30);
    v30--;
FuzzerInjectionPoint(31);
    const v34 = {

        get a() {
FuzzerInjectionPoint(33);
            let v33 = arguments;
FuzzerInjectionPoint(34);
            v33 >>>= v33;
FuzzerInjectionPoint(35);
            return v14;
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    return 256;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f29();
FuzzerInjectionPoint(41);
const v36 = f29();
FuzzerInjectionPoint(42);
9223372036854775807 >>> 9223372036854775807;
FuzzerInjectionPoint(43);
/^xxx$/mdvgi;
FuzzerInjectionPoint(44);
/\p{Script=Greek}/vg;
FuzzerInjectionPoint(45);
const v41 = { ...v36 };